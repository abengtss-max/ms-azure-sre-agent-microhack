# Look at the evidence yourself

Used in [Challenge 1](../challenges/01-onboard-and-baseline.md#part-b-baseline-and-live-report) and [Challenge 5](../challenges/05-major-incident.md#steps). Use these to see the same evidence the agent uses. They only read; they change nothing. Run the commands in PowerShell 7, in the lab folder. The Application Insights check is in the Azure portal.

## Pods and rollouts

```powershell
kubectl get pods -n aetherion
kubectl describe deploy flight-ops -n aetherion
kubectl rollout history deploy/flight-ops -n aetherion
```

## What changed, and when

- Workload changes: `kubectl rollout history deploy/<service> -n aetherion` shows each revision and its change cause. Replace `<service>` with a service name, for example `booking` or `flight-ops`.
- Azure changes, such as an API Management policy: open the resource group → **Activity log** and filter by when the problem started.

Changes made straight to the cluster don’t appear in the Activity log.

## The API front door

Customers fail but the Operations Center is green? Compare a direct call with a call through API Management:

```powershell
$st = Get-Content .\scripts\.env.aetherion.json -Raw | ConvertFrom-Json
(Invoke-WebRequest "http://$($st.gatewayIp)/api/status" `
    -SkipHttpErrorCheck).StatusCode
(Invoke-WebRequest "$($st.apimGatewayUrl)/aetherion/api/status" `
    -Headers @{ 'Ocp-Apim-Subscription-Key' = $st.apimSubscriptionKey } `
    -SkipHttpErrorCheck).StatusCode
```

If only the API Management call fails, the problem is in API Management.

## A value in Application Insights

1. Go to the [Azure portal](https://portal.azure.com), search for `aetherion-appi` and open it.
2. In the left menu, open **Investigate** → **Performance**. For failed requests, open **Failures**.
3. Set **Roles** to `aetherion-booking`, because your report shows Booking only. Set the same time range as your live report.
4. Compare the p95 value with your report. Small differences are normal while new data arrives.

[← Back to Challenge 1, Part B](../challenges/01-onboard-and-baseline.md#part-b-baseline-and-live-report)
