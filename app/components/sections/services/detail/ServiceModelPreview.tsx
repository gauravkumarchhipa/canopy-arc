import ServiceIcon from "../ServiceIcon";

type Props = {
  modelId: string;
  label: string;
  iconName: string;
};

export default function ServiceModelPreview({ modelId, label, iconName }: Props) {
  return (
    <div className="service-detail-model" data-model-card>
      <div className="service-detail-model-shadow" aria-hidden="true" />
      <canvas
        data-card-model={modelId}
        data-model-control
        role="img"
        aria-label={`${label} 3D model`}
        aria-hidden="true"
      />
      <div className="service-detail-model-icon" aria-hidden="true">
        <ServiceIcon name={iconName} />
      </div>
    </div>
  );
}
