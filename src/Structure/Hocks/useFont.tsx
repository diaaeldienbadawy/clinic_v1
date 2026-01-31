import { useEffect, useState } from 'react';
import { Font } from '@react-pdf/renderer';

const useFont = (url: string) => {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    fetch(url)
      .then(res => res.blob())
      .then(blob => {
        const reader = new FileReader();
        reader.onload = () => {
          Font.register({
            family: 'EBGaramond',
            src: reader.result as string,
          });
          setLoaded(true);
        };
        reader.readAsDataURL(blob);
      });
  }, [url]);

  return loaded;
};

export default useFont;
