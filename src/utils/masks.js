export const formatCpf = (value) => {
  let v = value.replace(/\D/g, ''); // Remove non-digits
  if (v.length <= 11) {
    v = v.replace(/(\d{3})(\d)/, '$1.$2');
    v = v.replace(/(\d{3})(\d)/, '$1.$2');
    v = v.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
  }
  return v;
};

export const formatPhone = (value) => {
  let v = value.replace(/\D/g, ''); // Remove non-digits
  if (v.length <= 11) {
    v = v.replace(/^(\d{2})(\d)/g, '($1) $2');
    v = v.replace(/(\d)(\d{4})$/, '$1-$2');
  }
  return v;
};
