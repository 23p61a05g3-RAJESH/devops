import java.math.BigInteger;
import java.security.MessageDigest;
public class MD5
{
	public static void main(String args[]) throws Exception
	{
		String input = "Hello World";
		try
		{
			MessageDigest md = MessageDigest.getInstance("MD5");
			System.out.println("MessageDigest Object Info");
			System.out.println("Message: "+md.getAlgorithm());
			System.out.println("Provider: "+md.getProvider());
			byte[] messageDigest = md.digest(input.getBytes());
			BigInteger no = new BigInteger(1, messageDigest);
			String hashtext = no.toString(16);
			while (hashtext.length() < 32)
			{
				hashtext = "0" + hashtext;
			}
			System.out.println("HashCode Generated");
			System.out.println(input+" : "+hashtext);
			}
			catch (Exception e)
			{
				throw new RuntimeException(e);
			}
	}
}
