import styled, { css } from 'styled-components'

type Variant = 'primary' | 'secondary' | 'danger' | 'cheer'

const variantStyles: Record<Variant, ReturnType<typeof css>> = {
  primary: css`
    background: linear-gradient(135deg, #67f0a8, #33c88c);
    color: #031015;
    box-shadow: 0 12px 30px rgba(103, 240, 168, 0.25);
  `,
  secondary: css`
    background: linear-gradient(135deg, #7c9fe7, #527cd6);
    color: #f8fbff;
    box-shadow: 0 12px 30px rgba(124, 159, 231, 0.25);
  `,
  danger: css`
    background: linear-gradient(135deg, #ff8f70, #ff3d54);
    color: #fff6f8;
    box-shadow: 0 12px 30px rgba(255, 61, 84, 0.2);
  `,
  cheer: css`
    background: linear-gradient(135deg, #ffdbe8, #cfe4ff);
    color: #2d3041;
    box-shadow: 0 12px 30px rgba(207, 228, 255, 0.35);
  `,
}

const ActionButton = styled.button<{ variant?: Variant }>`
  border: none;
  border-radius: 12px;
  padding: 10px 14px;
  font-weight: 700;
  letter-spacing: 0.01em;
  cursor: pointer;
  transition: transform 0.2s ease, filter 0.2s ease, box-shadow 0.2s ease;
  min-width: 100px;

  ${(props) => variantStyles[props.variant ?? 'primary']};

  &:hover {
    transform: translateY(-2px);
    filter: brightness(1.05);
  }

  &:disabled {
    opacity: 0.55;
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
  }
`

export default ActionButton
