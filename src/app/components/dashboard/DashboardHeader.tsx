interface DashboardHeaderProps {
    hello: string;
}

export function DashboardHeader({ hello }: DashboardHeaderProps) {
    return (
        <div>
            <span>{hello}</span>
        </div>
    );
}
