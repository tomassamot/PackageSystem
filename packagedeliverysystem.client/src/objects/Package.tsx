import { PID } from "./PID";
import { PackageStatus } from "./PackageStatus";

export interface Package {
    track_id: number,
    sender: PID,
    recipient: PID,
    current_status: PackageStatus,
    status_hist: Array<PackageStatus>
}